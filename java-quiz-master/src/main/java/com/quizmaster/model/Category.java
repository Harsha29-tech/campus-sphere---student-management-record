package com.quizmaster.model;

public class Category extends BaseEntity {
    private String slug;
    private String name;
    private String description;
    private int quizCount;

    public Category() {
        super();
    }

    public Category(int id, String slug, String name, String description) {
        super(id);
        this.slug = slug;
        this.name = name;
        this.description = description;
    }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getQuizCount() { return quizCount; }
    public void setQuizCount(int quizCount) { this.quizCount = quizCount; }

    @Override
    public String getEntitySummary() {
        return "Category[" + name + " (" + quizCount + " quizzes)]";
    }
}
