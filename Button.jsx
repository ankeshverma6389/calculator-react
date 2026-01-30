import style from "../App.module.css";
const But = ({ values,input }) => {
  return (
    <div className={style.btn}>
      {
        values.map((value)=>(
            <button key={value} className={style.button} onClick={input}>{value}</button>
        ))
      }
    </div>
  );
};
export default But;
