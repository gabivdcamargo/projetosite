import Link from "next/link";
import Image from "next/image";

export function Header() {
    return (

        <div>
            <header className="flex px-2 py-4 bg-zinc-990 text white">
                <div className="flex items-center justify-between w-full mx-auto maxx-w-7x1">
                    <div className="text-white">

                    </div>
                    <nav>
                        <ul className="flex text-white items-center justify-center">
                            <li>
                                Home
                            </li>

                            <li>
                                Contato
                            </li>

                        </ul>
                    </nav>
                </div>



                <ul className="flex text-black items-center justify-center gap-2">


                    <li className="flex items-center">
                        <Link href="/">
                            <Image
                                src="/new york 2.0.jpg"
                                alt="home"
                                width={22}
                                height={22}
                                className="p-1"
                            />
                        </Link>
                    </li>

                    <li>
                        <Link href="/">Home</Link>
                    </li>

                    <li>
                        <Link href="/Contatos">Contato</Link>
                    </li>

                    <li>
                        <Link href="/Produtos">Produtos</Link>
                    </li>

                </ul>
            </header>
        </div>
    )
}