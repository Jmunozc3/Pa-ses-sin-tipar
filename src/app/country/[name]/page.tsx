"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Paises } from "@/app/types.ts";
import { getCountryByName } from "@/app/lib/api/paises";
import { useRouter } from "next/navigation";

const Home = () => {
 
  const router = useRouter();
  const { name } = useParams();

  const [country, setCountry] = useState<Paises | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [miError, setError] = useState<string>("");

  useEffect(() => {
    if (!name || typeof name !== "string") return;

    setLoading(true);

    getCountryByName(name)
      .then((res) => {
        setCountry(res.data[0]);
        setError("");
      })
      .catch((e) => {
        setCountry(null);
        setError(`Error cargando los datos: ${e.message ? e.message : e}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [name]);

  return (
    <div className="mainContainer">
      <h1 className="tituloPrincipal">País</h1>

      <h2 onClick={ () => router.back() }>Volver</h2>

      {loading && <h2>Loading...</h2>}
      {miError && <h2>{miError}</h2>}

      {!loading && !miError && country && (
        <div className="countryCard">
          <img
            src={country.flags.png}
            alt={country.flags.alt || country.name.common}
            width={200}
          />

          <h2>{country.name.common}</h2>

          <p><strong>Nombre oficial:</strong> {country.name.official}</p>
          <p><strong>Bandera emoji:</strong> {country.flag}</p>
          <p><strong>Región:</strong> {country.region}</p>
          <p><strong>Subregión:</strong> {country.subregion}</p>
          <p><strong>Capital:</strong> {country.capital?.join(", ")}</p>
          <p><strong>Población:</strong> {country.population?.toLocaleString()}</p>
          <p><strong>Área:</strong> {country.area?.toLocaleString()} km²</p>

          <div>
            <strong>Idiomas:</strong>
            <ul>
              {country.languages &&
                Object.entries(country.languages).map(([clave, valor]) => (
                  <li key={clave}>
                    {clave}: {valor}
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <strong>Monedas:</strong>
            <ul>
              {country.currencies &&
                Object.entries(country.currencies).map(([clave, valor]) => (
                  <li key={clave}>
                    {clave}: {valor.name} ({valor.symbol})
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <strong>Nombres nativos:</strong>
            <ul>
              {country.name.nativeName &&
                Object.entries(country.name.nativeName).map(([clave, valor]) => (
                  <li key={clave}>
                    {clave}: {valor.common} - {valor.official}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;