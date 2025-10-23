import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const { blogPosts, findUserById } = useAppContext();

    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="text-center">
                <h1 className="text-3xl font-bold text-red-500">Artículo no encontrado</h1>
                <p className="mt-4 text-gray-600">
                    Lo sentimos, no pudimos encontrar la publicación que buscas.
                </p>
                <Link to="/blog" className="mt-6 inline-block bg-brand-primary text-white font-bold py-2 px-4 rounded-lg">
                    Volver al Blog
                </Link>
            </div>
        );
    }

    const author = findUserById(post.authorId);

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-lifted border border-gray-200">
            <article>
                <header className="mb-8 border-b pb-8">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight">{post.title}</h1>
                    <div className="flex items-center mt-6">
                        {author && (
                           <Link to={`/profile/${author.id}`}>
                             <img src={author.avatar} alt={author.name} className="w-12 h-12 rounded-full mr-4" />
                           </Link>
                        )}
                        <div>
                            {author && (
                                 <p className="font-semibold text-brand-dark">
                                    <Link to={`/profile/${author.id}`} className="hover:text-brand-primary">{author.name}</Link>
                                </p>
                            )}
                            <p className="text-sm text-gray-500">
                                Publicado el {new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                    </div>
                </header>

                <div className="prose prose-lg max-w-none text-gray-700">
                    <img src={post.imageUrl} alt={post.title} className="w-full rounded-lg mb-8" />
                    <p className="whitespace-pre-wrap font-sans">{post.content}</p>
                </div>
            </article>
        </div>
    );
};

export default BlogPostPage;