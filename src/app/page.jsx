'use client'
import styles from "./page.module.css";
import { useState, useEffect } from 'react';
import Card from "./components/card/card";


{ /*  Função para atualizar o nome que aparece na tela sem parar 

const TitleTypingEffect = ({ word }) => {
  const [typedWord, setTypedWord] = useState([]);
  const [originalWord, setOriginalWord] = useState(word);

  useEffect(() => {
    const timer = setInterval(() => {
      if (typedWord.length === originalWord.length) {
        setTypedWord([]);
      } else {
        const nextLetter = originalWord[typedWord.length];
        setTypedWord(prevTypedWord => [...prevTypedWord, nextLetter]);
      }
    }, 200); // Ajuste o intervalo conforme necessário
    return () => clearInterval(timer);
  }, [typedWord, originalWord]);

  return <h1>{typedWord.join('')}</h1>;
};
*/}

{/*
const TitleTypingEffect = ({ word }) => {
  const [typedWord, setTypedWord] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextLetter = word[typedWord.length];
      if (nextLetter) {
        setTypedWord(prevTypedWord => [...prevTypedWord, nextLetter]);
      } else {
        clearInterval(timer);
      }
    }, 200); // Ajuste o intervalo conforme necessário
    return () => clearInterval(timer);
  }, [typedWord, word]);

  return <h1>{typedWord.join('')}</h1>;
};

*/}

export default function Home() {

  
  return (

    <main className={styles.main}>
      <Card />
    </main>
  );
}
