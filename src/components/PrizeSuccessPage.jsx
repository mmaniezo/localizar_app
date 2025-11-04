import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/prize-success.css';

function PrizeSuccessPage() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [prizeData, setPrizeData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Busca dados do prêmio do localStorage
    const prizeInfo = localStorage.getItem('localizar_last_prize');
    
    if (prizeInfo) {
      setPrizeData(JSON.parse(prizeInfo));
    } else {
      // Se não tiver dados, volta para home
      navigate('/');
    }

    // Remove confetti após 5 segundos
    setTimeout(() => setShowConfetti(false), 5000);
  }, [navigate]);

  const rarityColors = {
    Comum: "#95a5a6",
    Raro: "#3477db",
    "Ultra-Raro": "#f1c40f",
  };

  const handleVote = () => {
    // Aqui você colocará o link real quando tiver
    alert("Link de votação será disponibilizado em breve!");
    // window.open("URL_DE_VOTACAO", "_blank");
  };

  const handleBackHome = () => {
    localStorage.removeItem('localizar_last_prize');
    navigate('/');
  };

  if (!prizeData) return null;

  return (
    <div className="prize-success-container">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              {['🎉', '✨', '🎊', '⭐', '🏆'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      {/* Animated Background Shapes */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="content-wrapper">
        {/* Header */}
        <header className="prize-header">
          <img src="/logoprojeto.png" alt="LocalizAR" className="logo" />
          <div className="status-badge">
            <div className="status-dot"></div>
            <span>Sistema Ativo</span>
          </div>
        </header>

        {/* Hero Section */}
        <main className="prize-main">
          {/* Success Badge */}
          <div className="success-badge-wrapper">
            <div className="success-badge">
              <span className="trophy-icon">🎉</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="main-heading">
            <h1 className="title-main">PARABÉNS!</h1>
            <h2 className="title-sub">Prêmio Resgatado com Sucesso! 🏆</h2>
          </div>

          {/* Prize Card */}
          <div className="prize-card">
            <div className="prize-emoji">
              <img src={prizeData.url_imagem} alt={prizeData.nome} />
            </div>
            <h3 className="prize-name">{prizeData.nome}</h3>
            <div 
              className="prize-rarity"
              style={{ 
                backgroundColor: `${rarityColors[prizeData.rarity]}40`,
                borderColor: rarityColors[prizeData.rarity],
                color: rarityColors[prizeData.rarity]
              }}
            >
              {prizeData.rarity}
            </div>
          </div>

          {/* Instructions */}
          <div className="instructions-card">
            <div className="instructions-content">
              <div className="instructions-icon">ℹ️</div>
              <div className="instructions-text">
                <h4>Próximos Passos</h4>
                <ul>
                  <li>
                    <span className="check-icon">✓</span>
                    Tire um print desta tela
                  </li>
                  <li>
                    <span className="check-icon">✓</span>
                    Apresente no nosso stand do evento
                  </li>
                  <li>
                    <span className="check-icon">✓</span>
                    Vote no LocalizAR para nos apoiar!
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="vote-card">
            <h3>Gostou do LocalizAR?</h3>
            <p>
              Ajude nosso projeto a crescer! Sua votação faz toda diferença para continuarmos inovando em realidade aumentada.
            </p>
            <button onClick={handleVote} className="vote-button">
              <span>Vote no LocalizAR</span>
              <span className="vote-emoji">🗳️</span>
            </button>
          </div>

          {/* Social Proof / Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Visitantes</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">250+</div>
              <div className="stat-label">Prêmios</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.9⭐</div>
              <div className="stat-label">Avaliação</div>
            </div>
          </div>

          {/* Back Home Button */}
          <button onClick={handleBackHome} className="back-home-button">
            <i className="fa-solid fa-arrow-left"></i> Voltar ao Início
          </button>
        </section>

        {/* Footer */}
        <footer className="prize-footer">
          <p>© 2025 LocalizAR - Navegação em AR para Eventos</p>
          <p>Desenvolvido com ❤️ pela equipe LocalizAR</p>
        </footer>
      </div>
    </div>
  );
}

export default PrizeSuccessPage;