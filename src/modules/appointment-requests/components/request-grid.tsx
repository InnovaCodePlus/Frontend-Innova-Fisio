import { useAppointmentRequests } from '../hooks/use-appointment-requests'
import { RequestCard } from './request-card'

export const RequestGrid = () => {

    const { requests } = useAppointmentRequests();
    
    return (
        <section>
            <div className='container'>
                <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {
                        requests.map((request) => (
                            <li key={request.id}>
                                <RequestCard request={request} />
                            </li>
                        ))
                    }
                </ul>
            </div>
        </section>
    )
}
