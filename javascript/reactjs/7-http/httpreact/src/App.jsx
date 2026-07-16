import './App.css'

import { /*useEffect,*/ useRef, useState } from 'react'

import { useFetch } from './hooks/useFetch';

const PRODUCTS_API = "http://localhost:3000/products";

function App() {
  const nomeFieldRef = useRef();
  // const [, setProducts] = useState([]); // Apenas o set
  const [name, setname] = useState("");
  const [price, setprice] = useState("");

  // Esse useEffect executa duas vezes
  // useEffect(()=>{
  //   const res = fetch(PRODUCTS_API);
  //   res.then((data)=>{
  //     data.json().then((d)=>{
  //       setProducts(d);
  //     })
  //   }).catch(e => console.log(e));
  // }, []);

  // Como o react esta em strictmode (vide main), o o conteudo do componente é chamado duas vezes
  // Idem para o use effect, mas isso só ocorre em dev
  // Em casos similares, lembrar de utilziar o AbortController para "cancelar" a requisição quando o componente for destruido
  // useEffect(()=>{
  //   async function getdata(){
  //     const res = await fetch(PRODUCTS_API);
  //     const data = await res.json();
  //     setProducts(data);
  //   }
  //   getdata();
  // }, []);

  const {data: items, httpConfig, loading} = useFetch(PRODUCTS_API);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const product = { name, price }

    // const res = await fetch(PRODUCTS_API, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json"
    //   },
    //   body: JSON.stringify(product)
    // });

    // const addedProduct = await res.json()
    // setProducts(prevProducts => [...prevProducts, addedProduct]);

    httpConfig(product, "POST")
    setname("");
    setprice("");
    nomeFieldRef.current.focus();
  }

  return (
    <div className="App">
      <h1>Lista de produtos</h1>
      {loading && <p>Carregando dados</p>}
      {!loading && 
        <ul>
          {items && items.map((p)=>(
            <li key={p.id}>
              {p.name} - R$ {p.price}
            </li>
          ))}
        </ul>
      }
      <div className="add-product">
        <form onSubmit={handleSubmit}>
          <label>
            Nome: <input ref={nomeFieldRef} type="text" value={name} name="name" onChange={e=>setname(e.target.value)} />
          </label>
          <label>
            Preço: <input type="number" value={price} name="price" onChange={e=>setprice(e.target.value)} />
          </label>
          <input disabled={loading} type="submit" value={loading ? "Aguarde" : "Enviar"} />
        </form>
      </div>
    </div>
  )
}

export default App
