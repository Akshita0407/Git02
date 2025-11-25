const Form = () => {
  return (
    <div
      style={{
        border: "10px",
        width: "full",
        height: "full",
        alignItems: "center",
        display: "flex",
        justifyItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "white",
          width: "400px",
          height: "200px",
        }}
      >
        <h2>Contact Us</h2>
        <input type="text" placeholder="enter your name" />
        <input type="text" placeholder="enter your password" />
        <button>Submit</button>
      </div>
    </div>
  );
};

export default Form;
