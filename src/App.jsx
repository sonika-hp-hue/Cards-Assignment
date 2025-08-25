
import './App.css';
import Card from './components/Card';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Sonika manjunath</h1>
        <p>Full Stack Developer</p>
      </header>

      <div className="card-container">
        <Card
          title="Web Development"
          description="Building modern, responsive websites and web apps using React, JavaScript, and CSS."
          image="https://blog.zegocloud.com/wp-content/uploads/2024/03/types-of-web-development-services.jpg"
          tags={['React', 'JavaScript']}
        />

        <Card
          title="Photography"
          description="Capturing beautiful moments and landscapes with natural lighting techniques."
          image="https://www.iphotography.com/wp-content/uploads/2023/09/Why-Photography-is-Good-for-Your-Health-Blog-5.jpg"
          tags={['Creative', 'Visual Arts']}
        />

        <Card
          title="Fitness & Health"
          description="Maintaining a healthy lifestyle with exercise, yoga, and mindful nutrition."
          image="https://bowensportsperformance.com/wp-content/uploads/2023/05/shutterstock_160379219.jpg"
          tags={['Wellness', 'Lifestyle']}
        />
      </div>
    </div>
  );
}

export default App;
