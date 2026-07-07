<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    // GET /api/articles
    public function index()
    {
        return Article::with('category')->orderBy('order')->get();
    }

    // GET /api/articles/{slug}
    public function show($slug)
    {
        $article = Article::where('slug', $slug)->with('category')->firstOrFail();

        return response()->json($article);
    }

    // GET /api/search?q=keyword
    public function search(Request $request)
    {
        $query = $request->query('q');

        $results = Article::where('title', 'like', "%{$query}%")
            ->orWhere('content', 'like', "%{$query}%")
            ->with('category')
            ->get();

        return response()->json($results);
    }

    // POST /api/articles
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:articles,slug',
            'content' => 'required|string',
            'order' => 'nullable|integer',
        ]);

        $article = Article::create($validated);

        return response()->json($article, 201);
    }

    // PUT /api/articles/{id}
    public function update(Request $request, Article $article)
    {
        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|unique:articles,slug,' . $article->id,
            'content' => 'sometimes|string',
            'order' => 'nullable|integer',
        ]);

        $article->update($validated);

        return response()->json($article);
    }

    // DELETE /api/articles/{id}
    public function destroy(Article $article)
    {
        $article->delete();

        return response()->json(['message' => 'Article deleted']);
    }
}