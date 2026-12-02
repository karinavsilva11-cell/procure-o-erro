async function buscarPost(id) {
  
  try {
    // const resposta = fetch(url);
    const resposta = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);

    if (!resposta.ok) {
      throw new Error('Erro ao buscar post');
    }

    const post = await resposta.json();

    console.log('Título: ' + post.title);

  } catch(erro) {
    console.error('Falha:' , erro.message);
  }
}

buscarPost(1);