export const NoData = () => {
    return (
        <div className="flex flex-col justify-center items-center h-full p-4 py-10">
            <img src="/no-data.svg" alt="No data" width={80} height={80} />
            <p className=" m-2 text-center text-gray-500">No data found</p>
        </div>
    )
}


export const ErrorComponent = ({message }: {message ? : string}) => {
    return (
        <div className="flex flex-col justify-center items-center h-full p-4 py-10">
            <img src="/no-data.svg" alt="No data" width={80} height={80} />
            <p className=" m-2 text-center text-gray-500">{message ?? 'Something Went Wrong'}</p>
        </div>
    )
}