import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const BlogPage: React.FC = () => {
    const { blogPosts, findUserById } = useAppContext();

    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extrabold text-brand-dark tracking-tight">
                    Desde Nuestra <span className="text-brand-accent">Comunidad</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                    Ideas, consejos y historias para mejorar tus conversaciones y experiencias en SeekSix.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map(post => {
                    const author = findUserById(post.authorId);
                    return (
                        <Link to={`/blog/${post.slug}`} key={post.slug} className="block group">
                            <div className="bg-white rounded-lg overflow-hidden shadow-subtle hover:shadow-lifted transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 h-full flex flex-col">
                                <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                                <div className="p-6 flex-grow flex flex-col">
                                    <h2 className="text-2xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">{post.title}</h2>
                                    <p className="text-gray-600 mt-2 flex-grow">{post.excerpt}</p>
                                    <div className="flex items-center mt-6 pt-4 border-t border-gray-200">
                                        {author && (
                                            <img src={author.avatar} alt={author.name} className="w-10 h-10 rounded-full mr-3" />
                                        )}
                                        <div>
                                            <p className="font-semibold text-brand-dark">{author?.name || 'Anónimo'}</p>
                                            <p className="text-sm text-gray-500">{new Date(post.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default BlogPage;