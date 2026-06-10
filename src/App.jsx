import a from './assets/a.jpg'

function App() {
  const dataBoxes = [
    { id: 1, title: 'Siêu thị mini & tạp hóa', image: a },
    { id: 2, title: 'Mỹ phẩm', image: a },
    { id: 3, title: 'box', image: a },
    { id: 4, title: 'box', image: a },
    { id: 5, title: 'box', image: a },
    { id: 6, title: 'box', image: a },
  ]

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-10">
        <p className="text-blue-600">Built for every industry</p>

        <h2 className="text-4xl font-my-serif">
          Thiết kế dành riêng cho từng ngành hàng bán lẻ
        </h2>

        <p className="text-gray-600">
          Hệ thống tùy biến theo đặc thù của từng mô hình kinh doanh
        </p>
      </div>

      <div className="flex gap-10 items-center justify-center mt-10 flex-wrap">
        {dataBoxes.map((item) => (
          <div
            key={item.id}
            style={{ backgroundImage: `url(${item.image})` }}
            className="w-50 h-80 border-2 border-transparent rounded-2xl flex flex-col justify-end p-3 text-white bg-cover bg-center bg-black/30 bg-blend-overlay shadow-md duration-300 cursor-pointer"
          >
            <div className="flex justify-between items-end w-full">
              <p className="break-words font-medium leading-tight max-w-[80%]">
                {item.title}
              </p>

              <span className="text-xl">↗</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
