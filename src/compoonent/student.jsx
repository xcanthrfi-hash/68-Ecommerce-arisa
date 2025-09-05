import myPro from '../Arisa.jpg';
function Student(props){
    const myStyle={
        color:'purple',
    }
    return(
        <div>
            <h3>student name:{props.name}</h3>
            <h3>Student No :{props.no}</h3>
            <h3>Section :{props.section}</h3>
            <img src={myPro}alt="Profile"style={{width:'100px',height:'100px'}}/>
        </div>
    );
}
export default Student;
