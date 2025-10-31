
import { useState } from 'react'
import './App.css'

function App() {
  const [divStyle,setDivStyle] = useState({height:'100vh',backgroundColor:''})

  const changeColor=(btncolor)=>{
    setDivStyle({height:'100vh',backgroundColor:btncolor})
    console.log(divStyle);
    
  }

  return (
    <div className='container' style={{...divStyle,padding:0,margin:0}}>
      <h1 className='text-center p-4'>BACKGROUND COLOR CHANGING APP</h1>
      <div className='row'>
        <div className="col-4"></div>
        <div className='col-5'>
          <h6 className='text-center pb-3 pt-3'>Click the circle below to choose your background color!!!</h6>
        </div>
        <div className="col-3"></div>
      </div>
      <div className="row py-3">
        <div className="col-5"></div>
        <div className="col-4">
          <button onClick={()=>changeColor('purple')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'purple'}}></button>
          <button onClick={()=>changeColor('indigo')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'indigo'}}></button>
          <button onClick={()=>changeColor('darkblue')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'darkblue'}}></button>
          <button onClick={()=>changeColor('darkgreen')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'darkgreen'}}></button>
          <button onClick={()=>changeColor('gold')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'gold'}}></button>
          <button onClick={()=>changeColor('darkorange')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'darkorange'}}></button>
          <button onClick={()=>changeColor('firebrick')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'firebrick'}}></button>
        </div>
        <div className="col-3"></div>
      </div>
      <div className="row py-3">
        <div className="col-5"></div>
        <div className="col-4">
          <button onClick={()=>changeColor('darkviolet')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'darkviolet'}}></button>
          <button onClick={()=>changeColor('slateblue')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'slateblue'}}></button>
          <button onClick={()=>changeColor('blue')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'blue'}}></button>
          <button onClick={()=>changeColor('forestgreen')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'forestgreen'}}></button>
          <button onClick={()=>changeColor('yellow')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'yellow'}}></button>
          <button onClick={()=>changeColor('orange')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'orange'}}></button>
          <button onClick={()=>changeColor('red')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'red'}}></button>
        </div>
        <div className="col-3"></div>
      </div>
      <div className="row py-3">
        <div className="col-5"></div>
        <div className="col-4">
          <button onClick={()=>changeColor('violet')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'violet'}}></button>
          <button onClick={()=>changeColor('mediumslateblue')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'mediumslateblue'}}></button>
          <button onClick={()=>changeColor('royalblue')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'royalblue'}}></button>
          <button onClick={()=>changeColor('yellowgreen')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'yellowgreen'}}></button>
          <button onClick={()=>changeColor('lemonchiffon')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'lemonchiffon'}}></button>
          <button onClick={()=>changeColor('lightsalmon')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'lightsalmon'}}></button>
          <button onClick={()=>changeColor('orangered')} className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'orangered'}}></button>
        </div>
        <div className="col-3"></div>
      </div>
        
    </div>
  )
}

export default App





{/* <div>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'violet'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'Indigo'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'blue'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'green'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'yellow'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'orange'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'red'}}></button>
        </div><br />
        <div>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'violet'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'Indigo'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'blue'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'green'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'yellow'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'orange'}}></button>
          <button className='btn border rounded-circle mx-2' style={{height:'30px',width:'30px',backgroundColor:'red'}}></button>
        </div>
        */}
