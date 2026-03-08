"use client";

import { useEffect, useState } from "react";
import "./globals.css";
import { Paises } from "./types.ts";
import { getAllCountries } from "./lib/api/paises";
import { getCountryByName } from "./lib/api/paises";
import { useRouter } from "next/navigation";

const Home = () => {

  const router = useRouter();

  const [countries, setCountries] = useState<Paises[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [miError, setError] = useState<string>("");

  const [name, setName] = useState<string>("");       // lo que escribes
  const [finalName, setFinalName] = useState<string>(""); // lo que confirmas

  useEffect(() => {
    setLoading(true);

    if (finalName) {
      getCountryByName(finalName)
        .then((res) => {
          const sorted = res.data.sort((a: Paises, b: Paises) =>
            a.name.common.localeCompare(b.name.common)
          );
          setCountries(sorted);
          setError("");
        })
        .catch((e) => {
          setCountries([]);
          setError(`Error cargando los datos: ${e.message ? e.message : e}`);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      getAllCountries()
        .then((res) => {
          const sorted = res.data.sort((a: Paises, b: Paises) =>
            a.name.common.localeCompare(b.name.common)
          );
          setCountries(sorted);
          setError("");
        })
        .catch((e) => {
          setCountries([]);
          setError(`Error cargando los datos: ${e.message ? e.message : e}`);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [finalName]);


  return (
    <div className="mainContainer">
      <h1 className="tituloPrincipal">Explorador de Paises</h1>

      {loading && <h2>Loading...</h2>}
      {miError && <h2>{miError}</h2>}

      {!loading && !miError && (
        <p className="totalResultados">{countries.length} paises encontrados</p>
      )}

      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Buscar paises..."/>

      <button onClick={() => setFinalName(name.trim())}>
        Search
      </button>

      <div className="countriesContainer">

        {countries.map((country) => (

          <div key={country.name.common} className="countryCard">
            <img
              src={country.flags.png}
              alt={country.flags.alt || country.name.common}
              width={150}
            />
            <h2 onClick={ () => router.push(`country/${country.name.common}`) }>{country.name.common}</h2>
            <p><strong>Nombre oficial:</strong> {country.name.official}</p>
            <p><strong>Región:</strong> {country.region}</p>
            <p><strong>Bandera emoji:</strong> {country.flag}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;