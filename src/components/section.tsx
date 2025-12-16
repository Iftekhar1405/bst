export const Section = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <div className={`p-4 mt-4 rounded-xl  ${className}`}>
            {children}
        </div>
    )
}