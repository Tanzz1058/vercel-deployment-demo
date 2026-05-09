import Image from "next/image";
import classes from "./post-header.module.css";
export default function PostHeader(props) {
    return (
      <header className={classes.header}>  
        <h1>{props.title}</h1>
        <Image src={props.image} alt={props.title} width={300} height={300}/>
      </header>
    );
  } 