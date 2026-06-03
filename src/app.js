const { useState } = React;

const sections = [
  { id: 'home', label: 'Página Inicial' },
  { id: 'sum', label: 'Sumadora' },
  { id: 'translate', label: 'Traductor de Números a Letras' },
  { id: 'table', label: 'Tabla de Multiplicar' }
];

const userProfile = {
  nombre: 'Cristian',
  apellido: 'De Leon Hernandez',
  correo: 'cristiandeleonhernandez949@gmail.com'
};

function convertirNumeroALetras(numero) {
  const unidades = [
    '', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'
  ];
  const especiales = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
  ];
  const decenas = [
    '', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'
  ];
  const centenas = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'
  ];

  if (numero === 0) return 'cero';
  if (numero === 1000) return 'mil';
  if (numero < 0 || numero > 1000 || !Number.isInteger(numero)) return 'Número inválido';

  let resultado = '';

  if (numero === 100) {
    return 'cien';
  }

  const centena = Math.floor(numero / 100);
  const resto = numero % 100;

  if (centena > 0) {
    resultado += `${centenas[centena]} `;
  }

  if (resto >= 10 && resto < 20) {
    resultado += especiales[resto - 10];
  } else {
    const decena = Math.floor(resto / 10);
    const unidad = resto % 10;

    if (decena === 1) {
      resultado += `diez`;
    } else if (decena === 2) {
      if (unidad === 0) {
        resultado += 'veinte';
      } else {
        resultado += `veinti${unidad === 1 ? 'ún' : ''}${unidades[unidad]}`;
      }
    } else if (decena > 2) {
      resultado += decenas[decena];
      if (unidad > 0) {
        resultado += ` y ${unidades[unidad]}`;
      }
    } else if (unidad > 0) {
      resultado += unidades[unidad];
    }
  }

  return resultado.trim();
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [sumA, setSumA] = useState('');
  const [sumB, setSumB] = useState('');
  const [sumResult, setSumResult] = useState('');
  const [numberToTranslate, setNumberToTranslate] = useState('');
  const [translationResult, setTranslationResult] = useState('');
  const [tableNumber, setTableNumber] = useState('');

  const handleSum = () => {
    const a = Number(sumA);
    const b = Number(sumB);
    const resultado = Number.isFinite(a) && Number.isFinite(b) ? a + b : 0;
    setSumResult(`${resultado}`);
  };

  const handleTranslate = () => {
    const value = Number(numberToTranslate);
    const texto = convertirNumeroALetras(value);
    setTranslationResult(texto);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="card">
            <div className="photo">
              <img src="WhatsApp Image 2026-06-03 at 5.24.56 PM.jpeg" alt="Foto de perfil" />
            </div>
            <h2>Datos personales</h2>
            <ul className="profile-list">
              <li><strong>Nombre:</strong> {userProfile.nombre}</li>
              <li><strong>Apellido:</strong> {userProfile.apellido}</li>
              <li><strong>Correo:</strong> {userProfile.correo}</li>
            </ul>
          </div>
        );
      case 'sum':
        return (
          <div className="card">
            <h2>Sumadora</h2>
            <p>Ingresa dos números y presiona el botón para ver el resultado.</p>
            <div className="input-row">
              <input
                type="number"
                value={sumA}
                onChange={(e) => setSumA(e.target.value)}
                placeholder="Número A"
              />
              <input
                type="number"
                value={sumB}
                onChange={(e) => setSumB(e.target.value)}
                placeholder="Número B"
              />
            </div>
            <button className="action" onClick={handleSum}>Sumar</button>
            <div className="result-box">Resultado: {sumResult === '' ? '---' : sumResult}</div>
          </div>
        );
      case 'translate':
        return (
          <div className="card">
            <h2>Traductor de números a letras</h2>
            <p>Ingresa un número entre 1 y 1000. El resultado se mostrará en español.</p>
            <input
              type="number"
              min="1"
              max="1000"
              value={numberToTranslate}
              onChange={(e) => setNumberToTranslate(e.target.value)}
              placeholder="Número entre 1 y 1000"
            />
            <button className="action" onClick={handleTranslate}>Traducir</button>
            <div className="result-box">Texto: {translationResult === '' ? '---' : translationResult}</div>
          </div>
        );
      case 'table':
        const value = Number(tableNumber);
        const rows = [];
        if (Number.isInteger(value)) {
          for (let i = 1; i <= 13; i++) {
            rows.push(`${value} × ${i} = ${value * i}`);
          }
        }
        return (
          <div className="card">
            <h2>Tabla de multiplicar</h2>
            <p>Ingresa un número y verás su tabla hasta el 13.</p>
            <input
              type="number"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="Número para la tabla"
            />
            <div className="table-result">
              {rows.length > 0 ? rows.map((line) => <div key={line}>{line}</div>) : 'Ingresa un número válido.'}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Menú de la App</h1>
        {sections.map((section) => (
          <button
            key={section.id}
            className={`menu-button ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
          </button>
        ))}
      </aside>
      <main className="main">
        {renderSection()}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
