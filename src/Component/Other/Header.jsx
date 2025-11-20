const Header=({data,logout})=>{
    return(
        <div className="header">
            <h1>hello,<br/>{data.firstname}</h1>
            <button onClick={logout}>Log Out</button>
        </div>
    )
}
export default Header;