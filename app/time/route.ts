export async function Get(){
    return  Response.json({time: new Date().toLocaleTimeString});
}