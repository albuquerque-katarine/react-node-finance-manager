function ErrorFinance({error, loadFinances}) {
    return (
        <div>
            <p>{error}</p>
            <button type="button" onClick={loadFinances}>
                Tentar novamente
            </button>
        </div>
    )
}

export default ErrorFinance;