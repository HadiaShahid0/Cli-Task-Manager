export default function Validation(title){
    if(!title || title.trim().length === 0){
        return{
            valid:false,
            message: "Task title is required"
        }
    }
    if(title.length>120){
        return{
            valid:false,
            message: "Task length is less than or equal to 120"
        }
    }
    return null
}