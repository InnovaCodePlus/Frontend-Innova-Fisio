import { Search01Icon } from "hugeicons-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group"


interface Props {
    className?: string
}

export const SearchInput = ({ className }: Props) => {
    // const { className } = props;

    return (
        <InputGroup className={className}>
            <InputGroupInput placeholder="Realizar busqueda..." />
            <InputGroupAddon>
                <Search01Icon className="size-5" />
            </InputGroupAddon>
        </InputGroup>
    )
}
