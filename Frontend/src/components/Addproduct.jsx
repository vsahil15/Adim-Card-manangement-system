import { useState } from "react"

function Addproduct(){
    const [isFormOpen,setIsFormOpen]=useState(false);

    const [productName,setProductName]=useState('');
    const [productPrice,setProductPrice]=useState('');
    const [productDescription,setProductDescription]=useState('');
    const [productImgUrl,setProductImgUrl]=useState('');

        const [product,setProduct] = useState([]);
                const [editingId, setEditingId] = useState(null);
        const handleCancel = () => {
            setProductName('');
            setProductPrice('');
            setProductDescription('');
            setProductImgUrl('');
            setEditingId(null);
            setIsFormOpen(false);
        };
    const handleAdd = () => {
        if (!productDescription.trim() || !String(productPrice).trim() || !productName.trim()) {
            alert('all fields are required');
            return;
        }

        if (editingId) {
            setProduct((prev) =>
                prev.map((p) => (p.id === editingId ? { ...p, name: productName, price: productPrice, description: productDescription, img: productImgUrl } : p))
            );
            setEditingId(null);
        } else {
            const newItem = {
                id: Date.now(),
                name: productName,
                price: productPrice,
                description: productDescription,
                img: productImgUrl,
            };
            setProduct((prev) => [...prev, newItem]);
        }

        setProductName('');
        setProductPrice('');
        setProductDescription('');
        setProductImgUrl('');
        setIsFormOpen(false);
    };

        const handleDelete = (id) => {
            setProduct((prev) => prev.filter((current) => current.id !== id));
        };
        const handleEdit = (id) =>{
             const editProduct = product.find((current) => current.id === id);
             if(!editProduct) return;
             setProductName(editProduct.name);
             setProductPrice(editProduct.price);
             setProductDescription(editProduct.description);
             setProductImgUrl(editProduct.img || '');
             setEditingId(editProduct.id);
            setIsFormOpen(true);
        };
    return (
        <>
        <div className="productContainer">
                        <div className="productHeader">
                            <button type='button' onClick={()=>{ setIsFormOpen(true); setEditingId(null); }}>Add Product</button>
                        </div>

                        {isFormOpen && (
                            <div className="form-modal" role="dialog" aria-modal="true">
                                <div className="form-box">
                                    <h3>{editingId ? 'Edit Product' : 'Add Product'}</h3>
                                    <input 
                                        type="text" 
                                        placeholder="Paste Image URL (e.g. https://...)" 
                                        value={productImgUrl} 
                                        onChange={(e) => setProductImgUrl(e.target.value)} 
                                    />
                                    {productImgUrl && (
                                        <div className="preview">
                                            <img src={productImgUrl} alt="preview" className="productimage" />
                                        </div>
                                    )}
                                    <input
                                        type='text'
                                        placeholder="enter product name"
                                        value={productName}
                                        onChange={(e)=>setProductName(e.target.value)}
                                    />
                                    <input
                                        type='number'
                                        placeholder="enter product price"
                                        value={productPrice}
                                        onChange={(e)=>setProductPrice(e.target.value)}
                                    />
                                    <input
                                        type='text'
                                        placeholder="enter product description"
                                        value={productDescription}
                                        onChange={(e)=>setProductDescription(e.target.value)}
                                    />
                                    <div className="form-actions">
                                        <button type='submit' onClick={handleAdd}>{editingId ? 'Save' : 'Add'}</button>
                                        <button type='button' className="cancel" onClick={handleCancel}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        )}

            <div className="product-grid">
                {product.map((item)=>(
                    <div key={item.id} className="product-card">
                        <div>
                            {item.img ? (
                                <img src={item.img} alt={item.name} className="productimage" />
                            ) : (
                                <div style={{height:160,display:'flex',alignItems:'center',justifyContent:'center',color:'#999'}}>No image</div>
                            )}
                        </div>
                        <h2>{item.name}</h2>
                        <span>{item.price}</span>
                        <p>{item.description}</p>
                        <div className="delete_button">
                            <button onClick={() => handleDelete(item.id)}>Delete</button> 
                        </div>
                        <div className="editbutton">
                            <button onClick={()=> handleEdit(item.id)}>Edit</button>
                        </div>
                    </div>

                ))}
            </div>

        </div>
        </>
    )
}

export default  Addproduct;