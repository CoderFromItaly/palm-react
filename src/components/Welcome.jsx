import { useEffect } from "react";

function Welcome() {
  useEffect(() => {
    document.title = "Palm Dreads";
  }, []);

  return <h2>Benvenuto su Palm Dreads</h2>;
}

export default Welcome;
