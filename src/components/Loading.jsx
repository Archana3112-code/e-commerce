// Small reusable component; the message can be changed with a prop
function Loading({ message = "Loading..." }) {
  return <p className="message">{message}</p>;
}

export default Loading;
