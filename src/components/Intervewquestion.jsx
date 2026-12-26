

const Intervewquestion = () => {
    const student=[2];
  return (
    <>
    {/* <p>{student.length && "no student found"}</p> */}
    {/* 1st solution */}
     <p>{student.length===0 && "no student found"}</p> 
     {/* 2nd solution */}
      {<p>{!student.length && "no student found"}</p>} 
     {/* 3rd solution */}
     {/* {<p>{!Boolean(student.length) && "no student found"}</p>} */}
    <p>Number of Student:{student.length}</p>
    </>
  )
}

export default Intervewquestion