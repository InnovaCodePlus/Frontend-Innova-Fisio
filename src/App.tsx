import { Button } from "./components/ui/button";


export default function App(){

    const customers = [
        {
            name: 'John Doe',
        },
        {
            name: 'Jane Smith',
        },
        {
            name: 'Alice Johnson',
        }
    ];


    return (
        <div> 
            {
                customers.map((customer) => (
                    <p key={customer.name}>
                        {customer.name}
                    </p>
                ))
            }

            <Button>
                Click Me
            </Button>
        </div>
    )
}