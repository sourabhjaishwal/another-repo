function App() {
  const city = "Bengaluru";
  const temperature = 28;
  const humidity = 70

  return (
    <div>
      <h1>🌥️ Weather AI Assistant</h1>
      <h2>{city}</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Humidity: {humidity}%</p>
    </div>
  );
}

export default App;
