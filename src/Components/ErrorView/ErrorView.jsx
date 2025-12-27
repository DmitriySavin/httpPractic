import errorMessage from "../../img/errorMessage.jpg";

export const ErrorView = ({ message }) => {
  return (
    <div>
      <img src={errorMessage} alt="#" />
      <p>{message}</p>
    </div>
  );
};
