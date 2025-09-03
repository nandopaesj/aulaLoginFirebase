import { auth } from '../firebase/config';
import { useAuth } from '../contexts/AuthContext'; // Importe o hook useAuth

function MainPage() {
  const { user } = useAuth(); // Acesse o objeto user do contexto

  const handleSignOut = () => {
    auth.signOut();
  };

  if (!user) {
    return <p>Carregando informações do usuário...</p>; // Ou redirecione para a página de login
  }

  return (
    <div>
      <h1>Página Principal</h1>
      {user.displayName && <p><strong>Nome: </strong>{user.displayName}</p>}
      {user.photoURL && <img src={user.photoURL} alt="Foto do usuário" />} <br /><br />
      <button onClick={handleSignOut}><strong>SAIR DA CONTA</strong></button>
      <br /><br />
      <img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDNiNmp3a2dsZzQ4NzJpNWVqaXVvMnZ6ZXU1M3U0dG5veWpzNWVhdSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/gLugCaElYXH7589sSb/giphy.gif" alt="GIF Cachorro com a orelha abaixando"  />
    </div>
  );
}

export default MainPage;
