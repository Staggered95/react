import img from '../images/logo.png';

const Navigation = () => {
    return (
        <nav className='flex w-full bg-green-200 p-2 rounded-b-lg items-center justify-between'>
            <div>
                <img className='w-8 h-8' src={img} alt="" />
            </div>

            <div>
                <ul className='flex gap-8'>
                    <li>
                        <a href="#">Home</a>
                    </li>
                    <li>
                        <a href="#">About</a>
                    </li>
                    <li>
                        <a href="#">Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navigation;