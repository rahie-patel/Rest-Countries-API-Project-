export default{
    async fetch(){
        const message = await Response.json( {message: "Countries endpoint ready"});
        return message;
    }
}