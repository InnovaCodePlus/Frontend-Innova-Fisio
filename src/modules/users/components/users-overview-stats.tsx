import { StatCard } from '@/modules/core/components/stat-card'

export const UsersOverviewStats = () => {
    return (
        <section className='pt-12'>
            <div className="container grid gap-4 md:grid-cols-2">
                <StatCard
                    title='Total usuarios registrados'
                    content={
                        <p className='text-2xl md:text-3xl text-white'>120</p>
                    }
                />

                <StatCard
                    title='Total usuarios registrados'
                    content={
                        <p className='text-2xl md:text-3xl text-white'>120</p>
                    }
                />
            </div>
        </section>
    )
}
