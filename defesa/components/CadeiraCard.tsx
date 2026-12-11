import Link from "next/link";
import { CadeiraResumo } from "@/models/interfaces";

interface Props {
    cadeira: CadeiraResumo;
}

export default function CadeiraCard({ cadeira }: Props) {
    return (
        <div>
            <Link href={`/cadeiras/${cadeira.id}`}>
                {cadeira.nome}
            </Link>
        </div>
    );
}