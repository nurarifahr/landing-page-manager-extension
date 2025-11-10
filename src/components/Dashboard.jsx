import React, { useEffect, useState } from 'react'

const Dashboard = () => {
const [data, setData] = useState([]);
const [filter, setFilter] = useState("all");
const [isDark, setIsDark] = useState(false);

useEffect(() => {
  fetch("/data.json")
    .then(res => res.json())
    .then(setData)
    .catch(console.error);
}, []);

useEffect(()=>{
    if(isDark){
        document.documentElement.classList.add("dark");
    }else{
        document.documentElement.classList.remove("dark");
    }
}, [isDark]);

const handleRemove = (id) => {
    const newData = data.filter(item => item.id !== id);
    setData(newData);
};

const handleToggle = (id) => {
    const updateData = data.map(item => item.id === id? {...item, isActive : !item.isActive} : item);
    setData(updateData);
}

const filteredData = data.filter(item => {
    if(filter === "inactive") return item.isActive;
    if(filter === "active") return !item.isActive;
    return true;
});

  return (
    <main>

      <div className='flex-between container'>
        <img src="/images/logo.svg" alt="" className='logo'/>
        <div 
        onClick={()=>setIsDark(!isDark)}
        className='button'>
            <img src={isDark? "/images/icon-sun.svg" : "/images/icon-moon.svg"} alt="" />
        </div>
      </div>

        <div className='container-dua'>
            <h1>Extensions List</h1>
            <div className='container-menu'>
            <button 
                onClick={() => setFilter("all")} 
                className={`button-menu ${filter === "all" ? "color-button" : "bg-white"}`}
            >
                All
            </button>

            <button 
                onClick={() => setFilter("active")} 
                className={`button-menu ${filter === "active" ? " color-button" : "bg-white"}`}
            >
                Active
            </button>

            <button 
                onClick={() => setFilter("inactive")} 
                className={`button-menu ${filter === "inactive" ? " color-button" : "bg-white"}`}
            >
                Inactive
            </button>
            </div>
        </div>

      <div>
        <ul className='container-grid'>
            {filteredData.map(({id, logo, name, description, isActive})=>(
                <li key={id}>
                    <div>
                        <div  className='flex-between gap-5 items-start'>
                            <img src={logo} alt=""/>
                            <div>
                                <h2>{name}</h2>
                                <p>{description}</p>
                            </div>
                        </div>
                        <div className='flex-between items-center pt-6'>
                            <button 
                            onClick={()=>handleRemove(id)}
                            className='button-menu bg-white text-text-neutral hover:bg-color'>Remove</button>

                            <div  onClick={()=>handleToggle(id)} className={`button-active ${isActive ? 'bg-active-button' : 'color-button'}`}>
                                <span 
                                className={`button-active-rounded ${isActive ? 'translate-x-0' : 'translate-x-5'}`}></span>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
      </div>
    </main>
  )
}

export default Dashboard
