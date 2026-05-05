import Link from "next/link";
import Btns from "./Btns"

export default function Header() {
    return (
        <header>
            <div className="bg-blue-50 fixed">
                <Link href="/contact">Contact</Link>
                <Link href="/">Home</Link>
                <Btns />
            </div>
        </header>
    );
}

