import "./styles.css";

export default function App() {
  return (
    <div className="card">
      <Photo />
      <Text name="David Ceballos" />
      <SkillsList />
    </div>
  );
}

function Photo() {
  return (
    <div>
      <img src="/myPhoto.jpg" className="avatar" />
    </div>
  );
}

function Text(props) {
  return (
    <div>
      <h1 className="data h1">{props.name}</h1>
      <p className="data body">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
        obcaecati culpa maxime eius eligendi, non tempore dolorem fuga ab ea
        tenetur autem nisi inventore facilis quibusdam voluptatum praesentium
        consectetur! Eos.
      </p>
    </div>
  );
}

function SkillsList() {
  return (
    <div className="skill-list">
      <Skills skill="HTML+CSS" emoji="😊" color="yellow" />
      <Skills skill="React" emoji="😂" color="blue" />
      <Skills skill="Git & Github" emoji="😜" color="purple" />
      <Skills skill="Webdesign" emoji="😎" color="pink" />
      <Skills skill="Svelte" emoji="😒" color="orange" />
    </div>
  );
}

function Skills(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}
