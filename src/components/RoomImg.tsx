
interface IRoomImgProps {
    src: string;
    alt: string;

}

interface IMainpageImgProps {
    src: string;
    alt: string;
}
export const RoomImg =({src, alt}:IRoomImgProps)=>{
    return(
        <>
         <div className=" bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105">
            <img src={src} 
            alt={alt} className="w-full h-80 object-cover" />                 
            <h2 className="text-white text-2xl font-bold bg-black/50 px-4 py-2 rounded-lg hover:underline  bottom-4 left-4">
            {alt} </h2>
         </div>

        </>
    )
}


 export const MainpageImg = ({ src, alt }: IMainpageImgProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <img src={src} alt={alt} className="w-full h-40 object-cover" />
    </div>
  )
}