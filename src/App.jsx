import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge ttile="Easy" targetTime={1} />
        <TimerChallenge ttile="Not easy" targetTime={5} />
        <TimerChallenge ttile="Getting tough" targetTime={10} />
        <TimerChallenge ttile="Pros only" targetTime={15} />
      </div>
    </>
  );
}

export default App;
