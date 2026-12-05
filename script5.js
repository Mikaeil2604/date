// import { tojalaali,toGregian } from "https://cdn.jsdelivr.net/npm/jalaali-js@2.0.2/+esm";
const converttype=document.getElementById("converttype");
const dateinput=document.getElementById("dateinput");
const convertbtn=document.getElementById("convertbtn");
const jalaliinput=document.getElementById("jalaliinput");
converttype.addEventListener("change",
function(){
    if(converttype.value==="tojalali"){
        dateinput.style.display="block";
        jalaliinput.style.display="none";
    }
    else{
        dateinput.style.display="none";
        jalaliinput.style.display="block";
    };
}
)
const result=document.getElementById("result");
convertbtn.addEventListener("click",
function(){
    const date=dateinput.value;
    if(date===""){
        result.innerText="لطفا نتایج را وارد کنید";
        return;
    }
    const parts=date.split("-");
    const year=Number(parts[0]);
    const month=Number(parts[1]);
    const day=Number(parts[2]);
    if(converttype.value==="tojalali"){
        const converted=jalaali.toJalaali(year,month,day);
        if(month<1 || month>12){
            result.innerText="ماه باید بین 1 تا 12 باشد";
            return;
        }
        if(day<1 || day>31){
            result.innerText="روز باید بین 1 تا 31 باشد";
            return;
        }
        result.innerText=
        converted.jy+"/"+
        converted.jm+"/"+
        converted.jd;
    }
    else{
        const jalalidate=jalaliinput.value;
        if(jalalidate===""){
            result.innerText="لطفا تاریخ شمسی خود را وارد کنید";
            return;
        }
        const parts=jalalidate.split("/");
        const year=Number(parts[0]);
        const month=Number(parts[1]);
        const day=Number(parts[2]);
        const converted=jalaali.toGregorian(year,month,day);
        result.innerText=
        converted.gy +"/"+
        converted.gm +"/"+
        converted.gd;
    }
}
);