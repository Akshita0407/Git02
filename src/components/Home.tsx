import Form from "./Form";

const Home = () => {
  return (
    <div
      style={{
        background: "aliceblue",
        textAlign: "center",
        justifyContent: "center",
        display: "flex",
        flexDirection: "column",
        width: "full",
        height: "80vh",
        color: "black",
        fontSize: "20px",
        fontWeight: "bold",
      }}
    >
      <h1>Home page</h1>
      <p>Welcome to Home page</p>
      <Form />
    </div>
  );
};

export default Home;
