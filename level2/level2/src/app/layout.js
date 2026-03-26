
import "./globals.css";


export default function RootLayout({ children,team }) {
  return (
    <html lang="en">
      <body className="flex w-screen h-screen"
       
      >
        <div className="w-[50%]">
          {children}</div>

    {/*yha par ye paralle routes hai jo ek hi layout par ek sath ajayege */}
        <div className="w-[50%] bg-amber-300">
           {team}</div>
        
       
      </body>
    </html>
  );
}
