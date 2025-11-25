import Form from "./Form";

const Home = () => {
  return (
    <div
      style={{
        textAlign: "center",
        justifyContent: "center",
        display: "flex",
        flexDirection: "column",
        width: "full",
        height: "80vh",
        color: "black",
        fontSize: "20px",
        fontWeight: "bold",
        padding: "20px",
      }}
    >
      <h1>Home page</h1>
      <h1>Fill this form to contact with us</h1>
      <Form />
    </div>
  );
};

export default Home;
