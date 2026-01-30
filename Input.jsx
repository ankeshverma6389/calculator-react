import style from "../App.module.css";
const Put = ({data}) => {
  return (
    <div className={style.input}>
      <input key={data} type="text" value={data} readOnly/>

    </div>
  )
};
export default Put;
