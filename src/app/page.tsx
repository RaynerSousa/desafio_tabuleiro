"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const IMAGENS = [
  "/mortal.jpg",
  "/crator.avif",
  "/exterminador.jpg",
  "/Gta.webp",
  "/residentevil.webp",
  "/pou.webp",
  "/goku.jpeg",
  "/spider.png",
];

// Duplica as img 
function criaCartas() {
  const pares = [...IMAGENS, ...IMAGENS]; 
  return pares
  // vai embaralhar as img
    .sort(() => Math.random() - 0.1)
    .map((img,u) => ({ id:u, img, virada: false, certa: false }));
}

export default function Jogo() {
  const [cartas, setCartas] = useState(criaCartas());
  const [selecionadas, setSelecionadas] = useState<number[]>([]);
  const [pontos, setPontos] = useState(0);

  // quando virar 2 cartas
  useEffect(() => {
    if (selecionadas.length === 2) {
      const [a, b] = selecionadas;
      if (cartas[a].img === cartas[b].img) {
        // se forem iguais -> ficam certas
        setCartas((c) =>
          c.map((card, i) =>
            i === a || i === b ? { ...card, certa: true } : card
          )
        );
        setPontos((p) => p + 1);
      } else {
        // se não forem iguais -> desvira depois de 1s
        setTimeout(() => {
          setCartas((c) =>
            c.map((card, i) =>
              i === a || i === b ? { ...card, virada: false } : card
            )
          );
        }, 1000);
      }
      setSelecionadas([]);
    }
  }, [selecionadas, cartas]);

  // virar carta
  function virarCarta(i: number) {
    if (cartas[i].virada || cartas[i].certa || selecionadas.length === 2)
      return;
    setCartas((c) =>
      c.map((card, idx) => (idx === i ? { ...card, virada: true } : card))
    );
    setSelecionadas((s) => [...s, i]);
  }

  // reiniciar jogo
  function reiniciar() {
    setCartas(criaCartas());
    setSelecionadas([]);
    setPontos(0);
  }

  return (
    <main className="p-6 mx-auto max-w-2xl text-center space-y-4">
      <h1 className="text-2xl font-bold">🎮 Jogo da Memória</h1>
      <p>Pontos: {pontos}</p>
      <button
        onClick={reiniciar}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Reiniciar
      </button>

      <div className="grid grid-cols-4 gap-3 mt-4">
        {cartas.map((carta, i) => (
          <button
            key={carta.id}
            onClick={() => virarCarta(i)}
            className="relative aspect-square w-full rounded-lg bg-gray-800"
          >
            {carta.virada || carta.certa ? (
              <Image
                src={carta.img}
                alt="carta"
                fill
                className="object-cover rounded-lg"
              />
            ) : (
              <span className="w-full h-full grid place-items-center text-white">
                ❓
              </span>
            )}
          </button>
        ))}
      </div>

      {pontos === IMAGENS.length && (
        <div className="p-4 mt-4 bg-green-600 text-white rounded-lg">
          🎉 Parabéns, você ganhou!
        </div>
      )}
    </main>
  );
}
