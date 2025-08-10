import '../styles/table-skeleton.scss';

export default function TableSkeleton() {
    return (
        <div className='table-skeleton'>
            <div className='table-skeleton__table'>
                <div className='table-skeleton__table-header'>
                    <div className='table-skeleton__header-row'>
                        <div className='table-skeleton__header-cell table-skeleton__header-cell--name'></div>
                        <div className='table-skeleton__header-cell table-skeleton__header-cell--email'></div>
                        <div className='table-skeleton__header-cell table-skeleton__header-cell--role'></div>
                        <div className='table-skeleton__header-cell table-skeleton__header-cell--date'></div>
                    </div>
                </div>

                {[...Array(5)].map((_, index) => (
                    <div key={index} className='table-skeleton__row'>
                        <div className='table-skeleton__cell table-skeleton__cell--name'>
                            <div className='table-skeleton__avatar'></div>
                            <div className='table-skeleton__name'></div>
                        </div>
                        <div className='table-skeleton__cell table-skeleton__cell--email'>
                            <div className='table-skeleton__text'></div>
                        </div>
                        <div className='table-skeleton__cell table-skeleton__cell--role'>
                            <div className='table-skeleton__badge'></div>
                        </div>
                        <div className='table-skeleton__cell table-skeleton__cell--date'>
                            <div className='table-skeleton__text'></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
