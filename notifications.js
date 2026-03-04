html, body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  background: #0A0A0F;
  color: #ffffff;
  font-family: 'Inter', system-ui, sans-serif;
  height: 100%;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior: none;
}

button {
  cursor: pointer;
  font-family: inherit;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50%       { transform: scale(1.18); opacity: 1; }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px rgba(255,107,53,0.35); }
  50%       { box-shadow: 0 0 45px rgba(255,107,53,0.8); }
}

@keyframes popIn {
  0%   { transform: scale(0.7); opacity: 0; }
  75%  { transform: scale(1.08); }
  100% { transform: scale(1);   opacity: 1; }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
