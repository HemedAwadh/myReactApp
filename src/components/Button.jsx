function Button(props){
    let num = 0;
    const great = () =>{
        num++;
        console.log(num);
    };
    return(
        <>
           <button onClick={great}>{props.title}</button>
        </>
    )
}
export default Button