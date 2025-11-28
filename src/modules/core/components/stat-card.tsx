import type { ReactNode } from "react";
import { Card, CardContent } from "./card";

interface Props {
    title: string;
    content: ReactNode;
}

export const StatCard = ({ content, title }: Props) => {
    return (
        <Card>
            <CardContent>
                <h4 className="mb-4">{ title }</h4>
                { content }
            </CardContent>
        </Card>
    )
}
