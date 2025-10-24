


export default function Header(){


    return(
        <header className="bg-background/95 backdrop-blur sticky top-0 z-50 w-full border-b border-border">

            <div className="container mx-auto px-4  sm:px6 lg:px-8">

                <div className="flex h-16 items-center justify-between">

                    <div className="flex items-center">
                        <h1 className="text-2xl font-bold text-red-600 cursor-pointer " style={{ filter: "drop-shadow(0 0 17px #ee0000)" }}>Blood Glove</h1>
                    </div>
                </div>
            </div>
        </header>
    )
};