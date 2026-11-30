import Link from 'next/link'

const Products = () => {
    return (
        <div>

            <Link href={"/products/1234"}>Iphone 15</Link>
            <Link href={"/products/0987"}>Iphone 18</Link>

        </div>
    )
}

export default Products