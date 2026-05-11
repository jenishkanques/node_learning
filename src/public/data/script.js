const fetchData = () => {
    return new Promise(async (resolve, reject) => {
        try {
            const res = await fetch('/data/list');
            console.log(res);

            const data = await res.json();
            console.log(data);

            if (res.ok) {
                resolve(data);
            } else {
                reject('Error fetching data');
            }
        } catch (err) {
            reject(err);
        }
    });
};

//! delete listner

// (async () => {
//     try {
//         const result = await fetchData();

//         Object.entries(result.data).map(([key, value]) => {
//             //
//             const tableBody = document.querySelector('tbody');

//             const row = document.createElement('tr');
//             row.classList.add('w-full');

//             const keyCell = document.createElement('td');
//             keyCell.classList.add('min-w-[200px]', 'max-w-[250px]', 'word-break', 'break-all');
//             keyCell.textContent = key;

//             const valueCell = document.createElement('td');
//             valueCell.classList.add('min-w-[200px]', 'max-w-[250px]', 'word-break', 'break-all');
//             valueCell.textContent = value;

//             const editCell = document.createElement('td');
//             editCell.classList.add('min-w-[200px]', 'max-w-[250px]', 'word-break', 'break-all');
//             editCell.textContent = 'Edit';

//             const deleteCell = document.createElement('td');
//             deleteCell.classList.add('min-w-[200px]', 'max-w-[250px]', 'word-break', 'break-all');
//             deleteCell.setAttribute('onclick', `deleteItem('${key}')`);
//             deleteCell.textContent = 'Delete';

//             row.appendChild(keyCell);
//             row.appendChild(valueCell);
//             row.appendChild(editCell);
//             row.appendChild(deleteCell);
//             tableBody.appendChild(row);
//         });
//     } catch (error) {
//         console.error(error);
//     }
// })();

function App() {
    const [data, setData] = React.useState({});
    const [isEdit, setIsEdit] = React.useState(null);
    const [isModelOpen, setIsModelOpen] = React.useState(null);

    const deleteItem = async (key) => {
        console.log(key);

        try {
            const res = await fetch(`/data/delete?shortUrl=${key}`, {
                method: 'DELETE'
            });

            if (res.ok) {
                console.log('Item deleted successfully');
                getData();
            } else {
                console.error('Error deleting item');
            }
        } catch (err) {
            console.error('Error deleting item:', err);
        }
    };

    const getData = () => {
        fetchData()
            .then((result) => {
                console.log(result);
                setData(result.data);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const { key, value, params } = isEdit;
        console.log(key);

        try {
            const res = await fetch(`/data/update?shortUrl=${params}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'Application/json' },
                body: JSON.stringify({ url: value, shortUrl: key })
            });
            if (res.ok) {
                console.log('Item updated successfully');
                setIsEdit(null);
                getData();
            } else {
                console.error('Error updating item');
            }
        } catch (err) {
            console.error('Error updating item:', err);
        }
    };

    React.useEffect(() => {
        getData();
    }, []);
    return (
        <div>
            {isEdit && (
                <div
                    onClick={() => {
                        setIsEdit(null);
                    }}
                    className="w-full h-screen fixed top-0 left-0 flex justify-center items-center bg-[#000000d1]"
                >
                    <div class="w-full min-h-screen flex justify-center items-center">
                        <form
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                            onSubmit={handleSubmit}
                            class="w-[300px] bg-white p-4 border border-grey-100 rounded-md shadow-md flex flex-col gap-3"
                        >
                            <h1 class="text-xl font-bold text-center">URL Shortener</h1>
                            <div class="flex flex-col gap-1">
                                <label for="url">Enter URL:</label>
                                <input
                                    type="url"
                                    name="url"
                                    value={isEdit.value}
                                    onChange={(e) => {
                                        setIsEdit((prev) => {
                                            return { ...prev, value: e.target.value };
                                        });
                                    }}
                                    class="w-full border border-grey-100 outline-none px-2 py-1"
                                />
                            </div>
                            <div class="flex flex-col gap-1">
                                <label for="shortUrl">Enter Short Code:</label>
                                <input
                                    type="text"
                                    name="shortUrl"
                                    value={isEdit.key}
                                    onChange={(e) => {
                                        setIsEdit((prev) => {
                                            return { ...prev, key: e.target.value };
                                        });
                                    }}
                                    class="w-full border border-grey-100 outline-none px-2 py-1"
                                />
                            </div>
                            <button type="submit" id="form-btn" class="bg-[blue] px-2 py-1 rounded-md text-white">
                                Shortener
                            </button>
                            <h2 class="text-center">Shortened URLs</h2>
                        </form>
                    </div>
                </div>
            )}
            {isModelOpen && (
                <div
                    onClick={() => {
                        setIsModelOpen(null);
                    }}
                    className="w-full h-screen fixed top-0 left-0 flex justify-center items-center bg-[#000000d1]"
                >
                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                        className="w-[300px] bg-white flex flex-col justify-center items-center gap-4 p-3 rounded-md"
                    >
                        <h1 className="text-lg font-medium">Are you sure to delete?</h1>
                        <div className="flex gap-4">
                            <button
                                className="px-3 py-1 bg-red-500 text-white rounded-md"
                                onClick={() => {
                                    deleteItem(isModelOpen);
                                    setIsModelOpen(null);
                                }}
                            >
                                Yes
                            </button>
                            <button className="px-3 py-1 bg-gray-300 rounded-md" onClick={() => setIsModelOpen(null)}>
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <div class="w-full h-full border border-grey-100 shadow-md p-3">
                <table class="w-full block">
                    <thead class="w-full">
                        <tr class="w-full">
                            <th class="min-w-[200px] max-w-[250px] text-left">Key</th>
                            <th class="min-w-[200px] max-w-[250px] text-left">Value</th>
                            <th class="min-w-[200px] max-w-[250px] text-left">Edit</th>
                            <th class="min-w-[200px] max-w-[250px] text-left">Delete</th>
                        </tr>
                    </thead>
                    <tbody class="w-full">
                        {Object.entries(data).map((obj) => {
                            const [key, value] = obj;
                            return (
                                <tr class="w-full">
                                    <td class="min-w-[200px] max-w-[250px] word-break break-all">{key}</td>
                                    <td class="min-w-[200px] max-w-[250px] word-break break-all">{value}</td>
                                    <td
                                        class="min-w-[200px] max-w-[250px] word-break break-all"
                                        onClick={() => {
                                            setIsEdit({ key, value, params: key });
                                        }}
                                    >
                                        Edit
                                    </td>
                                    <td
                                        class="min-w-[200px] max-w-[250px] word-break break-all cursor-pointer"
                                        onClick={() => setIsModelOpen(key)}
                                    >
                                        Delete
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
