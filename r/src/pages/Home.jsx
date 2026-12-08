import Card from "../components/card";

function Home() {
    return (
        <div className="home">
            <h1>Welcome to My React App</h1>
            <p>My first React applicationusing Vite.</p>
            <Card
            title="Card Title"
            description="A JavaScript Library for building user interfaces "
            />
        </div>
    );
}
export default Home;