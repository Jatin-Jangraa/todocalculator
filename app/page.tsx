import Image from "next/image";
import Todo from "./components/Todo";
import Link from "next/link";

export default function Home() {
  return (<>
  <Todo/>
   <Link href="/calculator">
        Go to Calculator
   </Link>
  </>)
}





     