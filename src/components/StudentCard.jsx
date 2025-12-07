function StudentCard({name, course , score}){
    return(
        <div style={{ 
        border: "1px solid #ccc", 
        padding: "10px", 
        margin: "10px", 
        borderRadius: "8px" 
      }}>

      <h3>Name: {name}</h3>
      <p>Course: {course}</p>
      <p>Score: {score}</p>
    </div>
  );
}
    
export default StudentCard;